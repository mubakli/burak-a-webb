import connectDB from "../../../../lib/db";
import { getTradeUserId } from "../../../../lib/tradeSession";
import User from "../../../../models/User";

export async function GET() {
  try {
    await connectDB();

    const userId = await getTradeUserId();
    if (!userId) {
      return Response.json({ message: "Please sign in." }, { status: 401 });
    }

    const user = await User.findById(userId);
    if (!user) {
      return Response.json({ message: "User not found." }, { status: 404 });
    }

    return Response.json(
      { balance: user.balance, portfolio: user.portfolio },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    console.error(error);
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
