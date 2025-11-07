'use client'

import { Button } from "@mui/material"

export default function Error({ error, reset }) {
    return (
        <div style={{ padding: "20px", textAlign: "center", display: "flex", flexDirection: "column", gap: "10px", margin: "100px auto" }}>
            <h1>⚠️ Oops! An error occurred.</h1>
            <p>{error.message}</p>

            <div>
                <Button variant="outlined" onClick={() => reset()}>
                    Try again
                </Button>
            </div>
        </div>
    )
}
