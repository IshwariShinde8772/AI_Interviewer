
import React, { useState } from 'react'
import { BsRobot } from "react-icons/bs"
import { IoSparkles } from "react-icons/io5"
import { motion } from "motion/react"
import { FcGoogle } from "react-icons/fc"
import { signInWithPopup } from 'firebase/auth'
import { auth, provider } from '../utils/firebase'
import { ServerUrl } from '../App'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Auth({ isModel = false }) {

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const handleGoogleAuth = async () => {
        try {
            setLoading(true)

            // Step 1: Google authentication
            const response = await signInWithPopup(auth, provider)

            const User = response.user
            const name = User.displayName
            const email = User.email

            // Step 2: Send details to backend
            const result = await axios.post(
                ServerUrl + "/api/auth/google",
                { name, email },
                { withCredentials: true }
            )

            // Step 3: Store user data in Redux
            dispatch(setUserData(result.data))

            console.log("Login successful:", result.data)

            // Step 4: Navigate after successful backend login
            if (isModel) {
                navigate('/')
            } else {
                navigate('/')
            }

        } catch (error) {
            console.log(
                "Google login error:",
                error.response?.data || error
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={`
            w-full
            ${isModel
                ? "py-4"
                : "min-h-screen bg-[#f3f3f3] flex items-center justify-center px-6 py-20"}
        `}>

            <motion.div
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.05 }}
                className={`
                    w-full
                    ${isModel
                        ? "max-w-md p-8 rounded-3xl"
                        : "max-w-lg p-12 rounded-[32px]"}
                    bg-white shadow-2xl border border-gray-200
                `}>

                <div className='flex items-center justify-center gap-3 mb-6'>
                    <div className='bg-black text-white p-2 rounded-lg'>
                        <BsRobot size={18} />
                    </div>
                    <h2 className='font-semibold text-lg'>Prep-AI</h2>
                </div>

                <h1 className='text-2xl md:text-3xl font-semibold text-center leading-snug mb-4'>
                    Get ready for your next interview with
                    <span className='bg-green-100 text-green-600 px-3 py-1 rounded-full inline-flex items-center gap-2'>
                        <IoSparkles size={16} />
                        AI-powered practice
                    </span>
                </h1>

                <p className='text-gray-500 text-center text-sm md:text-base leading-relaxed mb-8'>
                    Sign in to practice interview questions, review your progress,
                    and get actionable performance feedback.
                </p>

                <motion.button
                    onClick={handleGoogleAuth}
                    disabled={loading}
                    whileHover={{ opacity: 0.9, scale: 1.03 }}
                    whileTap={{ opacity: 1, scale: 0.98 }}
                    className='w-full flex items-center justify-center gap-3 py-3 bg-black text-white rounded-full shadow-md disabled:opacity-60'>

                    <FcGoogle size={20} />
                    {loading ? "Signing in..." : "Sign in with Google"}

                </motion.button>

            </motion.div>
        </div>
    )
}

export default Auth
