import express from 'express';
import cors from 'cors';
import apiRouter from './routes/api.js';

const app = express();


app.use(cors());
app.use(express.json());


app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}]  ${req.method.padEnd(6)} ${req.path}`);
    next();
});


app.get('/', (req, res) => {
    res.send('API is running smoothly');
});

app.use('/api', apiRouter);


app.use((req, res, next) => {
    const err = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
    err.status = 404;
    next(err);
});


app.use((err, req, res, next) => {
    if (err.name === 'ValidationError') {
        err.status = 400;
        err.message = Object.values(err.errors).map(e => e.message).join(', ');
    }

    const errStatus = err.status || 500;
    console.error(`[ERROR] ${errStatus} — ${err.message}`);

    res.status(errStatus).json({
        error: {
            status: errStatus,
            message: err.message || 'Internal Server Error',
        },
    });
});

export default app;