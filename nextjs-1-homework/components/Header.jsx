"use client";
import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Link from "next/link";
import { usePathname } from "next/navigation";
// import Link from "next/link";


export default function Header() {
    const path = usePathname()


    let navItems = [
        { title: "Home", href: "/" },
        { title: "Store", href: "/store" },
        { title: "Support", href: "/support" },
        { title: "About", href: "/about" }
    ];


    return (
        <AppBar position="static">
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                {/* لوگو */}
                <Typography variant="h6" component="div">
                    MySite
                </Typography>

                {/* لینک‌ها */}
                <Box>
                    {navItems.map((item, index) => {

                        return <button
                            key={index}
                            style={{
                                border: "none",
                                backgroundColor: "transparent",
                                color: "white",
                                padding: "8px 13px",
                                fontSize: "15px",
                                cursor: "pointer",
                            }}
                        >
                            <Link href={item.href} className={path === item.href ? "active" : ""}>
                                {item.title}
                            </Link>
                        </button>
                    })}

                </Box>
            </Toolbar>
        </AppBar>
    );
}

