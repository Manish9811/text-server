import express from 'express';
import cors from 'cors';
import { timingSafeEqual } from 'node:crypto';
import 'dotenv/config';
import loginLimiter from './middleware/loginLimiter.js';
import {validate} from './middleware/validate.js';
import { loginSchema } from './schema/auth.schema.js';
const app = express();
const port = 4000;


app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(express.json())
app.get('/', (request, response) => {
	response.json({ message: 'Express server is running' });
});

app.post('/api/auth/login', loginLimiter, validate(loginSchema), (request, response) => {
	const { email, password } = request.body ?? {};
	if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
		return response.status(400).json({ message: 'Email and password are required' });
	}

    

    console.log('Received login request:', { email, password });

	const configuredEmail = process.env.LOGIN_EMAIL;
	const configuredPassword = process.env.LOGIN_PASSWORD;

	if (!configuredEmail || !configuredPassword) {
		return response.status(503).json({ message: 'Login is not configured on the server' });
	}

	const emailMatches = email.trim().toLowerCase() === configuredEmail.trim().toLowerCase();
	const submittedPassword = Buffer.from(password, 'utf8');
	const expectedPassword = Buffer.from(configuredPassword, 'utf8');
	const passwordMatches = submittedPassword.length === expectedPassword.length
		&& timingSafeEqual(submittedPassword, expectedPassword);

	if (!emailMatches || !passwordMatches) {
		return response.status(401).json({ message: 'Invalid email or password' });
	}

	return response.json({
		message: 'Login successful',
		user: { email: configuredEmail.trim() },
	});
});

app.listen(port, () => {
	console.log(`Server listening on http://localhost:${port}`);
});
