import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
    {
        chat: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Chat',
            required: [true, 'Chat reference is required']
        },
        content: {
            type: String,
            required: [true, 'Message content is required'],
            trim: true
        },
        role: {
            type: String,
            required: [true, 'Role is required'],
            enum: {
                values: ['user', 'ai'],
                message: '{VALUE} is not a valid role. It must be either "user" or "ai"'
            }
        }
    },
    {
        timestamps: true, // Automatically manages createdAt and updatedAt properties
    }
);

const Message = mongoose.model('Message', messageSchema);

export default Message;
