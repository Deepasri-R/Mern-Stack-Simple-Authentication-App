import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Grid, Link, Button, Paper, TextField, Typography } from "@mui/material";

function Login({ setIsLoggedIn }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(""); // State for error messages
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        console.log("Attempting to login with:", { email, password });

        try {
            const result = await axios.post("http://localhost:3001/login", { email, password }, { withCredentials: true });
            console.log("Login result:", result);

            if (result.data === "Success") {
                const response = await axios.get('http://localhost:3001/user', { withCredentials: true });
                if (response.data.user) {
                    setIsLoggedIn(true);
                    console.log("User logged in successfully, navigating to home.");
                    navigate("/home", { state: { user: response.data.user } });
                }
            } else {
                setError("Login failed. Please check your credentials.");
            }
        } catch (err) {
            console.error("Login error:", err);
            // Check for specific error responses and set the appropriate message
            if (err.response) {
                setError(err.response.data);
            } else {
                setError("An error occurred during login. Please try again.");
            }
        }
    };

    const paperStyle = { padding: "2rem", margin: "100px auto", borderRadius: "1rem", boxShadow: "10px 10px 10px" };
    const heading = { fontSize: "2.5rem", fontWeight: "600" };
    const row = { display: "flex", marginTop: "2rem" };
    const btnStyle = { marginTop: "2rem", fontSize: "1.2rem", fontWeight: "700", backgroundColor: "blue", borderRadius: "0.5rem" };

    return (
        <Grid align="center">
            <Paper style={paperStyle} sx={{ width: { xs: '80vw', sm: '50vw', md: '40vw', lg: '30vw', xl: '20vw' } }}>
                <Typography component="h1" variant="h5" style={heading}>Login</Typography>
                <form onSubmit={handleLogin}>
                    <TextField style={row} fullWidth type="email" label="Email" placeholder="Enter Email" name="email" onChange={(e) => setEmail(e.target.value)} />
                    <TextField style={row} fullWidth type="password" label="Password" placeholder="Enter Password" name="password" onChange={(e) => setPassword(e.target.value)} />
                    <Button style={btnStyle} variant="contained" type="submit">Login</Button>
                </form>
                {error && <p style={{ color: 'red' }}>{error}</p>} {/* Display error message */}
                <p>Don't have an account? <Link href="/signup">SignUp</Link></p>
            </Paper>
        </Grid>
    );
}

export default Login;
