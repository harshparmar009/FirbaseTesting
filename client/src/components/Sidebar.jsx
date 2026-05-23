function Sidebar({ onlineUsers }) {
  return (
    <div className="w-[250px] bg-white border-r p-5">

      <h2 className="text-xl font-bold mb-4">
        Online Users
      </h2>

      <div className="space-y-2">

        {onlineUsers.map((user, index) => (
          <div
            key={index}
            className="bg-gray-100 p-2 rounded-lg"
          >
            {user}
          </div>
        ))}

      </div>
    </div>
  );
}

export default Sidebar;