import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Box } from '@mui/material';
import Link from 'next/link';

import data from "../data.json"




export default function ProductsTable() {
    console.log(data);

    const boldTitle = { fontWeight: 'bold', color: '#333' }

    return (
        <div>

            <TableContainer component={Paper} sx={{ maxWidth: "60%", padding: "10px", display: "flex", justifyContent: "center", margin: "50px auto" }}>
                <Table sx={{ maxWidth: 650 }} size="small" aria-label="a dense table">
                    <TableHead>
                        <TableRow>
                            <TableCell align="center" sx={boldTitle}>Product Name</TableCell>
                            <TableCell align="center" sx={boldTitle}>Calories</TableCell>
                            <TableCell align="center" sx={boldTitle}>Protein (g)</TableCell>
                            <TableCell align="center" sx={boldTitle}>Fat (g)</TableCell>
                            <TableCell align="center" sx={boldTitle}>Carbs (g)</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.map((product) => (
                            <TableRow
                                key={product.id}
                                hover
                                sx={{ '&:last-child td, &:last-child th': { border: 0 }, cursor: "pointer" }}
                            >
                                <TableCell align="center">
                                    <Link href={`/store/${product.id}`}>{product.name}</Link>
                                </TableCell>
                                <TableCell align="center">
                                    <Link href={`/store/${product.id}`}>{product.calories}</Link>
                                </TableCell>
                                <TableCell align="center">
                                    <Link href={`/store/${product.id}`}>{product.protein}</Link>
                                </TableCell>
                                <TableCell align="center">
                                    <Link href={`/store/${product.id}`}>{product.fat}</Link>
                                </TableCell>
                                <TableCell align="center">
                                    <Link href={`/store/${product.id}`}>{product.carbs}</Link>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

        </div>
    )
}
