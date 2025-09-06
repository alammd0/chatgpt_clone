import { decoded } from "@/config/decoded";
import prisma from "@/lib/db";
import { getAnswer } from "@/lib/llma";
import { NextRequest, NextResponse } from "next/server";
// import { v4 as uuidv4 } from 'uuid';

// TODO Related to conversationId 

export async function POST(req : NextRequest){
    try{

        const {message, conversationId} = await req.json();

        if(!message){
            return NextResponse.json({
                message : "Please provide message"
            })
        }

        const userId = await decoded(req);
        console.log("User ID : ", userId);

        // 1. find and Create Conversation
        let conversation = null ; 
        if(conversationId){
            conversation = await prisma.conversation.findUnique({
                where : {
                    id : conversationId
                },
                include : {
                    messages : true
                }
            })
        }else {
            // here new conversation section 
            conversation = await prisma.conversation.create({
                data : {title : "New Chat"},
                include : {
                    messages : true
                }
            })
        }

        // 2. Save user Message in DB 
        const userMsg = await prisma.message.create({
            data : {
                role : "USER",
                content : message,
                conversationId : conversation?.id,
                userId : userId || null
            }
        })

        // 3. get full conversation history 
        const conversationHistory = await prisma.message.findMany({
            where : {
                conversationId : conversation?.id
            },
            orderBy : {
                createdAt : "desc"
            }
        });


        const messages = conversationHistory.map( (msg) => {
            return {
                role : msg.role.toLowerCase() as "user" | "assistant" | "system",
                content : msg.content
            }
        });

        // call the chat completion api
        const aiMessage = await getAnswer(JSON.stringify(messages));
        console.log("AI Message : ", aiMessage);

        if(!aiMessage){
            return NextResponse.json({
                message : "AI Message is empty"
            }, {
                status : 400
            })
        }

        // save the ai message in db
        const assistantMsg = await prisma.message.create({
            data : {
                role : "ASSISTANT",
                content : aiMessage,
                conversationId : conversation?.id,
            }
        });

        // here return the full conversation history
        return NextResponse.json({
            message : "Conversation history",
            reply : aiMessage
        })
    }
    catch(error : any){
        return NextResponse.json({
            error : error.message
        },{
            status : 500
        })
    }
}   