import Course from "@/model/Course"
import connectDB from "@/utils/dbConfig"
import { NextResponse } from "next/server"

export const GET = async (request, {params}) => {
    try {
        connectDB()
        const {id} = await params
        const course = await Course.findById(id).where({approved: 'no'})
        console.log(course)
        return new NextResponse(JSON.stringify(course), {status: 200})
    } catch (error) {
        return new NextResponse('Something went wrong', {status: 500})
    }
}


