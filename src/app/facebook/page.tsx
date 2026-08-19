"use client"
import { useRouter } from "next/navigation";
import { Button } from "react-bootstrap";

const FacebookPage = () => {

    const router = useRouter();

    // const handleBackToHome = () => {
    //     router.push("/home");
    // }
    const handleBackToHome = () => {
        router.back();
    }
    return (
        <>
            <h1>Facebook Page</h1>
            {/* <div>
                <button onClick={handleBackToHome}>Back to Home</button>
            </div> */}
            <div className = "mt-2 mb-2">
                <Button variant="danger" onClick={handleBackToHome}>
                    Back to Home
                </Button>
            </div>
        </>
    )
}

export default FacebookPage;
    