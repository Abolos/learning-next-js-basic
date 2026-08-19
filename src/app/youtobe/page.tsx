"use client"

import { useRouter } from "next/navigation"
import { Button } from "react-bootstrap"

const YoutobePape = () => {
    const router = useRouter()
    const handleBackToHome = () => {
        router.push("/home")
    }
    return (
        <div>
            <h1>Welcome to Youtobe Page</h1>
            <div className="mt-2 mb-2">
                <Button variant="danger" onClick={handleBackToHome}>
                    Back to Home
                </Button>
            </div>
        </div>
    )
}

export default YoutobePape