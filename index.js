import express from 'express';
import Joi from 'joi';
import { links, getLinkBySlug } from './storage/links.js'
import { linksRoute } from './routes/linksRoute.js'
import helmet from 'helmet';

const PORT = process.env.PORT || 3000;
const app = express();
// middleware to parse request body in req object
app.use(express.json());
app.use(helmet());

// links CRUD route
app.use('/api/links', linksRoute);

// Slug redirection endpoint
app.get('/api/redirect/:slug', (req, res) => {
    const linkData = getLinkBySlug(req.params.slug);
    if (!linkData) {
        const err = new Error(`slug ${req.params.slug} not found!`);
        err.code = 404;
        throw err;
    }
    res.redirect(linkData.link);
});

// Error handler middleware (it has four parameters)
app.use((err, req, res, next) => {
    res.status(err.code || 500).send(err.message);
});

app.listen(PORT, () => {
    console.log(`server listening on port:${PORT}`)
});