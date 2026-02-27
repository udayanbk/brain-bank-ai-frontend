import { Link, useNavigate } from "react-router-dom";
import { getUser, logout } from "../utils/auth";

export default function Header({ onLogout }: any) {
	const navigate = useNavigate();
	const user = getUser();

	return (
		<div
			style={{
				display: "flex",
				justifyContent: "space-between",
				padding: 15,
				borderBottom: "1px solid #ddd",
				marginBottom: 20,
				background: "white",
			}}
		>
			<h3>🧠 SecondBrain AI</h3>

			<div>
				{user ? (
					<>
						<span style={{ marginRight: 15 }}>
							{console.log("user", user)}
							{user?.userName}
						</span>

						<button
							onClick={() => {
								logout();
								// onLogout();
								navigate("/")
							}}
							style={{
								padding: "6px 12px",
								background: "black",
								color: "white",
								borderRadius: 6,
							}}
						>
							Logout
						</button>
					</>
				) : (
					<div className="flex gap-4">
						<Link to={"/login"}>Login</Link>
						<Link to={"/register"}>Register</Link>
					</div>
				)}
			</div>
		</div>
	);
}
