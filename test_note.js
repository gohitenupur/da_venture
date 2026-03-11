import jwt from 'jsonwebtoken';
import fetch from 'node-fetch'; // if node 18+, native fetch is available
// Node 18+ has native fetch, so we can just use that.

const test = async () => {
    const token = jwt.sign({ id: 'admin123', role: 'admin' }, 'thisisthesecretkeyformockrlstoken');

    // get Investors first
    const res = await fetch('http://localhost:5000/api/investors', {
        headers: { 'Authorization': `Bearer ${token}` }
    });

    const data = await res.json();
    if (!data.success || data.data.length === 0) {
        console.log("No investors found or error", data);
        return;
    }

    const investor = data.data[0];
    console.log("Updating investor ID:", investor._id);

    const putRes = await fetch(`http://localhost:5000/api/investors/${investor._id}`, {
        method: 'PUT',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ note: "Test note from script" })
    });

    const putData = await putRes.json();
    console.log("PUT Response:", putData);
}

test().catch(console.error);
