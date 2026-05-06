// union |

type UserRole = 'admin' | 'user';

const getDashboard = (role: UserRole) => {
    if (role === "admin") {
        return "Admin Dashboard"
    } else if (role === "user") {
        return "User Dashboard"
    } else{
        return "guest dashboard"
    }
};

getDashboard('admin')

// intersection &

type Employee = {
    id: string;
    name: string;
    phoneNo: string;
};

type Manager = {
    designation: string;
    teamsize: number;
};

type EmployeeManager = Employee & Manager

const chowdhuryShaheb: EmployeeManager = {
    id: "123",
    name: "Chowdhury Shaheb",
    phoneNo: "017",
    designation: "manager",
    teamsize: 20,
}
