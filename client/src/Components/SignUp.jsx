import React, { useState } from "react"; 
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Grid, Link, Button, Paper, TextField, Typography } from "@mui/material";

function SignUp() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    // Validate the entire form
    const validateForm = () => {
        let formErrors = {};

        if (!name) {
            formErrors.name = "Name is required.";
        }
        if (!email) {
            formErrors.email = "Email is required.";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            formErrors.email = "Email is not valid.";
        }
        if (!password) {
            formErrors.password = "Password is required.";
        } else if (password.length < 8) {
            formErrors.password = "Password must be at least 8 characters long.";
        } else if (!/[A-Z]/.test(password)) {
            formErrors.password = "Password must contain at least one uppercase letter.";
        } else if (!/[a-z]/.test(password)) {
            formErrors.password = "Password must contain at least one lowercase letter.";
        } else if (!/[0-9]/.test(password)) {
            formErrors.password = "Password must contain at least one number.";
        }
        if (password && confirmPassword && password !== confirmPassword) {
            formErrors.confirmPassword = "Passwords do not match.";
        }

        setErrors(formErrors);
        return Object.keys(formErrors).length === 0; // If no errors, form is valid
    };

    const handleSignup = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            const response = await axios.post("http://localhost:3001/signup", { 
                name, 
                email, 
                password 
            });

            if (response.status === 201) {
                console.log("User created successfully");
                navigate("/login");
            } else {
                console.log("Unexpected response:", response);
                alert("An unexpected error occurred. Please try again.");
            }
        } catch (err) {
            if (err.response) {
                console.error("Server Error:", err.response.data);
                if (err.response.status === 400) {
                    alert("Email already exists. Please use a different email.");
                } else {
                    alert("Server error occurred. Please try again later.");
                }
            } else if (err.request) {
                console.error("Network Error:", err.request);
                alert("Network error. Please check your connection.");
            } else {
                console.error("Error:", err.message);
                alert("An error occurred. Please try again.");
            }
        }
    };

    const paperStyle = {padding: "2rem", margin: "100px auto", borderRadius:"1rem", boxShadow: "10px 10px 10px"};
    const heading = {fontSize:"2.5rem", fontWeight:"600"};
    const row = {display:"flex", marginTop:"2rem"};
    const btnStyle={marginTop:"2rem", fontSize:"1.2rem", fontWeight:"700", backgroundColor:"blue", borderRadius:"0.5rem"};

    return (
        <div>
            <Grid align="center" className="wrapper">
                <Paper style={paperStyle} sx={{width: {
                    xs: '80vw', 
                    sm: '50vw', 
                    md: '40vw', 
                    lg: '30vw', 
                    xl: '20vw',
                }, height: { lg: '60vh'}}}>
                    <Typography component="h1" variant="h5" style={heading}> Signup </Typography>
                    <form onSubmit={handleSignup}>
                        <TextField 
                            style={row} 
                            sx={{label: { fontWeight: '700', fontSize:"1.3rem" }}}
                            fullWidth 
                            type="text" 
                            label="Enter Name" 
                            name="name" 
                            onChange={(e)=>setName(e.target.value)}
                            error={!!errors.name}
                            helperText={errors.name}
                        />
                        <TextField 
                            style={row} 
                            sx={{label: { fontWeight: '700', fontSize:"1.3rem" }}}
                            fullWidth 
                            label="Email" 
                            variant="outlined" 
                            type="email" 
                            placeholder="Enter Email" 
                            name="email" 
                            onChange={(e)=>setEmail(e.target.value)}
                            error={!!errors.email}
                            helperText={errors.email}
                        />                    
                        <TextField 
                            style={row} 
                            sx={{label: { fontWeight: '700', fontSize:"1.3rem" }}}
                            fullWidth 
                            label="Password" 
                            variant="outlined" 
                            type="password" 
                            placeholder="Enter Password" 
                            name="password" 
                            onChange={(e)=>setPassword(e.target.value)}
                            error={!!errors.password}
                            helperText={errors.password}
                        />
                        <TextField 
                            style={row} 
                            sx={{label: { fontWeight: '700', fontSize:"1.3rem" }}}
                            fullWidth 
                            label="Confirm Password" 
                            variant="outlined" 
                            type="password" 
                            placeholder="Confirm Password" 
                            name="confirmPassword" 
                            onChange={(e)=>setConfirmPassword(e.target.value)}
                            error={!!errors.confirmPassword}
                            helperText={errors.confirmPassword}
                        />
                        
                        <Button style={btnStyle} variant="contained" type="submit">SignUp</Button>
                    </form>
                    <p>Already have an account?<Link href="/login"> Login</Link></p>
                </Paper>
            </Grid>
        </div>
    )
}

export default SignUp;
