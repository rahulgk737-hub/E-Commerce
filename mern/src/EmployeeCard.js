import EmployeeSkills from "./EmployeeSkills";
import EmployeePage from "./EmployeePage";
import Badge from "@mui/material/Badge";

function EmployeeCard( {employee} ) {
  return (
    <div>
      <Badge badgeContent = "51">
      <h2>Employee Details</h2>
      <p>Name: {employee.name}</p>
      <p>Role: {employee.role}</p>
      <p>Salary: ₹{employee.salary}</p>

      <EmployeeSkills skills={employee.skills} />
      </Badge>
    </div>
  );
}

export default EmployeeCard;