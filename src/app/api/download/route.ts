import { NextRequest, NextResponse } from "next/server";
import { verifyDownloadJWT } from "@/lib/download-token";
import { prisma } from "@/lib/prisma";
import { getProductById } from "@/lib/products";
import path from "path";
import fs from "fs";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");

  if (!token) {
    return new NextResponse("Missing token", { status: 400 });
  }

  // Verify JWT
  let payload: ReturnType<typeof verifyDownloadJWT>;
  try {
    payload = verifyDownloadJWT(token);
  } catch {
    return new NextResponse("Invalid or expired download link", { status: 403 });
  }

  // Look up the token record in the database
  const downloadToken = await prisma.downloadToken.findUnique({
    where: { id: payload.tokenId },
    include: { order: true },
  });

  if (!downloadToken) {
    return new NextResponse("Download token not found", { status: 404 });
  }

  // Check expiry (belt-and-suspenders — JWT also carries expiry)
  if (new Date() > downloadToken.expiresAt) {
    return new NextResponse("Download link has expired", { status: 410 });
  }

  const product = getProductById(downloadToken.productId);
  if (!product) {
    return new NextResponse("Product not found", { status: 404 });
  }

  // Increment download count
  await prisma.downloadToken.update({
    where: { id: downloadToken.id },
    data: { downloadCount: { increment: 1 } },
  });

  // Serve the file from /public/templates (in production use cloud storage)
  const filePath = path.join(process.cwd(), "public", product.templateFile);

  if (!fs.existsSync(filePath)) {
    // Template PDF doesn't exist yet — return a placeholder response
    return new NextResponse(
      `Template file not found at ${product.templateFile}. Please upload the PDF.`,
      { status: 404 }
    );
  }

  const fileBuffer = fs.readFileSync(filePath);
  const filename = `${product.id}.pdf`;

  return new NextResponse(fileBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
