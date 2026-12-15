import { Conversation } from "../model/conversation.js"
import { Messages } from '../model/messages.js'

export const sendMessage = async (req, res) => {
    try {
        const senderId = req.id;
        const receiverId = req.params.id;

        const { message } = req.body;

        let getConversation = await Conversation.findOne({
            participants : { $all : [ senderId, receiverId ]}
        })

        if(!getConversation){
            getConversation = await Conversation.create({
                participants : [senderId, receiverId]
            })
        }

        const newMessage = await Messages.create({
            senderId,
            receiverId,
            message
        })

        if(newMessage) {
            getConversation.message.push(newMessage._id);
        }

        await getConversation.save();

        // socket.io

        return res.status(201).json({
            success : true,
            message : "Message send"
        })

    }catch(err) {
        return res.status(500).json({
            success : false,
            message : err.message
        })
    }
}



export const getMessage = async (req, res) => {
    try {
        const receiverId = req.params.id;

        const senderId = req.id;
        
        const conversation = await Conversation.findOne({
            participants : { $all : [senderId, receiverId]}
        }).populate("message")

        // console.log("Conversation:", conversation);
        // console.log("Messages:", conversation?.message);

        return res.status(200).json({
            success : true,
            message : conversation?.message
        })
    }catch (err) {
        return res.status(500).json({
            success : false,
            message : err.message
        })
    }
}