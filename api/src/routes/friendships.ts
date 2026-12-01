import { Hono } from "hono";
import { sessionMiddleware } from "../middlewares/session-middleware";
import { Friendship } from "../models/Friendship";
import { client } from "../db/database";
import { Types } from "mongoose";

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const friendshipRouter = new Hono()

friendshipRouter.post("/find", sessionMiddleware, async (c) => {
    const session = c.get("session");
    if (!session) return c.json({ message: "You are not logged in!" }, 401);

    const body = await c.req.json().catch(() => null);
    const findBy = body?.findBy;

    if (typeof findBy !== "string") {
        return c.json({ message: "findBy must be a string" }, 400);
    }

    const query = findBy.trim().toLowerCase();

    if (query.length < 4 || query.length > 30) {
        return c.json({ message: "findBy must be 4 to 30 characters" }, 400);
    }

    const foundUsers = await client
        .db()
        .collection("user")
        .find(
            {
                username: { $regex: escapeRegex(query) },
                _id: { $ne: new Types.ObjectId(session.user.id) },
            },
            {
                projection: { username: 1, displayUsername: 1, image: 1 },
            }
        )
        .limit(20)
        .toArray();

    return c.json(
        foundUsers.map((u) => ({
            id: u._id.toString(),
            username: u.username,
            displayUsername: u.displayUsername ?? u.username,
            image: u.image ?? null,
        }))
    );
});

friendshipRouter.post("/sendrequest", sessionMiddleware, async (c) => {
    const session = await c.get("session")

    if (!session) return c.json({})

    const body = await c.req.json()

    const from_id = session.user.id
    const to_id = body.to_id

    if (!to_id) return c.json({})
    if (to_id.length < 1 || to_id.length > 40) return c.json({})

    const newFriendRequest = new Friendship({
        from: from_id,
        to: to_id,
    })

    const response = await newFriendRequest.save()

    console.log(response)

    return c.json({})
})

friendshipRouter.get("/getrequests", sessionMiddleware, async (c) => {
    const session = await c.get("session")

    if (!session) return c.json({})

    const getMyRequests = await Friendship.find({ to: session.user.id })

    console.log(getMyRequests)

    return c.json(
        getMyRequests.map((u) => ({
            _id: u._id.toString(),
            from: u.from.toString(),
            to: u.to.toString()
        })
    ))
})

export default friendshipRouter