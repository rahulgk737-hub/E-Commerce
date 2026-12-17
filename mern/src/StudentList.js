import React, { useEffect } from "react";
import StudentCard from "./StudentCard";
import { useState } from "react";


function StudentList({ data }) {


  return (
    <div>
      
   <StudentCard data = {data} />
      
    </div>
  );
}

export default StudentList;