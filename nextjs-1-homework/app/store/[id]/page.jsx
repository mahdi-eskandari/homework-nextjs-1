'use client'

import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import data from '../../../data.json'
import NotFound from './not-found';



export default function page({ params }) {

    const product = data.find(p => p.id === params.id);

    if (!product) return NotFound();



    return (
        <div style={{ marginTop: "20px", padding: "0 50px", display: "flex", alignItems: "center", gap: "100px" }}>
            <Card sx={{ maxWidth: 300 }}>
                <CardMedia
                    sx={{ height: 300 }}
                    image={product.image}
                    title={product.name}

                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {product.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {product.name} has {product.calories} calories, {product.fat}g fat, {product.carbs}g carbs, and {product.protein}g protein.
                    </Typography>
                </CardContent>
            </Card>

            <div>
                <Button
                    variant="outlined"
                    sx={{ border: "1px solid black" }}
                >
                    <Link href={"/store"} style={{ textDecoration: "none", color: "black" }}>
                        Go Back
                    </Link>
                </Button>
            </div>
        </div>
    )



}
