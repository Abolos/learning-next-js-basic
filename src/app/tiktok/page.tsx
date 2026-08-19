"use client";
import { useRouter } from "next/navigation";
import { Button } from "react-bootstrap"

const TiktokPage = () => {
    const router = useRouter();
    const handleBackToHome = () => {
        router.push("/home");
    }
    return (
        <>
            <h1>Welcome to Tiktok Pape</h1>
            <div className="mt-2 mb-2">
                <Button variant="danger" onClick={handleBackToHome}>
                    Back to Home
                </Button>
            </div>
        </>
    )
}

export default TiktokPage