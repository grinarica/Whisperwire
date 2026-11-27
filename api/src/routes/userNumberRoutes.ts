import { Hono } from "hono";
import { sessionMiddleware } from "../middlewares/session-middleware";
import UserNumber from "../models/UserNumber";

const userNumberRoutes = new Hono()

userNumberRoutes.post("/new-number", sessionMiddleware, async (c) => {
    const session = c.get("session")

    const user_id = session?.user.id

    if (!user_id) return c.json({"message": "Error creating new number!"}, 500)

    const newNumber = new UserNumber({
        user_id: user_id,
        user_number: 4234234 // TO DO
    })

    const query = await newNumber.save()

    console.log(query)

    return c.json({}, 200)
})

export default userNumberRoutes