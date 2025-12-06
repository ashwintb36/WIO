import { Schema, model } from 'mongoose';

const loginSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        enum: ['active', 'inactive', 'pending'],
        default: 'pending'
    },
});

loginSchema.statics.addUser = async function (formData) {
    const user = new this(formData);
    return await user.save();
};

// Changed 'Loginmodel' to 'Login' (PascalCase) for convention
const Login = model('Login', loginSchema);

// Export the correctly named model
export default Login;