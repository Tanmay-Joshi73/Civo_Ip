import { Request, Response } from 'express';
import express from 'express';
const app = express();
app.get('get', (req, res) => {
    res.send("Response from the server");
});
app.listen(8000, '127.0.0.1', () => {
    console.log("Response from the given server");
});
//# sourceMappingURL=index.js.map