import mongoose from 'mongoose';

const chatSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User reference is required']
        },
        title: {
            type: String,
            required: [true, 'Chat title is required'],
            trim: true,
            minlength: [1, 'Title must be at least 1 character long'],
            maxlength: [100, 'Title cannot exceed 100 characters']
        }
    },
    {
        timestamps: true, // Automatically manages createdAt and updatedAt properties
    }
);

const Chat = mongoose.model('Chat', chatSchema);

export default Chat;
