"use strict";
// union |
Object.defineProperty(exports, "__esModule", { value: true });
const getDashboard = (role) => {
    if (role === "admin") {
        return "Admin Dashboard";
    }
    else if (role === "user") {
        return "User Dashboard";
    }
    else {
        return "guest dashboard";
    }
};
getDashboard('admin');
const chowdhuryShaheb = {
    id: "123",
    name: "Chowdhury Shaheb",
    phoneNo: "017",
    designation: "manager",
    teamsize: 20,
};
//# sourceMappingURL=unionAndIntersection.js.map