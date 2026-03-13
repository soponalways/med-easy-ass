import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function GET() {
    try {
        const filePath = path.join(process.cwd(), "public", "data.json");

        const file = await fs.readFile(filePath, "utf-8");
        const data = JSON.parse(file);

        return NextResponse.json({
            success: true,
            data,
        }, {
            status: 200,
            statusText: "Data Fetched"
        });
    } catch (error: any) {
        return NextResponse.json(
            {
                success: false,
                message: error.message as string,
            },
            { status: 500 }
        );
    }
}