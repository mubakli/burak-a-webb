import connectDB from "../../../../lib/db";
import { getTradeUserId } from "../../../../lib/tradeSession";
import User from "../../../../models/User";

export async function POST(req) {
  try {
    await connectDB();

    // The account comes from the session, never from the request.
    const userId = await getTradeUserId();
    if (!userId) {
      return Response.json({ message: "Please sign in." }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    const { portfolio, balance } = body ?? {};
    if (!Array.isArray(portfolio) || !Number.isFinite(balance) || balance < 0) {
      return Response.json(
        { message: "Portfolio and balance are required." },
        { status: 400 },
      );
    }

    const user = await User.findById(userId);
    if (!user) {
      return Response.json({ message: "User not found." }, { status: 404 });
    }

    user.portfolio = portfolio;
    user.balance = balance;
    await user.save();

    return Response.json({ message: "Portfolio updated successfully!" });
  } catch (error) {
    console.error(error);
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
