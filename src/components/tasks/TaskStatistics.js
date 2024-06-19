import React, { useState, useEffect } from "react";
import {
  AlarmFill,
  Calendar2WeekFill,
  CheckCircleFill,
  XCircleFill,
} from "react-bootstrap-icons";
import "./Tasks.css";

const TaskStatistics = (props) => {
  const [total, setTotal] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [overdue, setOverdue] = useState(0);
  const [inProcess, setInProcess] = useState(0);
  const [pending, setPending] = useState(0);

  useEffect(() => {
    setTotal(props.tasks.length)
    setPending(props.tasks.filter(task => task.taskStatus === 0).length)
    setInProcess(props.tasks.filter(task => task.taskStatus === 1).length)
    setOverdue(props.tasks.filter(task => task.taskStatus === 2).length)
    setCompleted(props.tasks.filter(task => task.taskStatus === 3).length)
  })

  useEffect(() => {

   
      const totalInterval = setInterval(() => {
        if(total > 0){
          setTotal((prevTotal) => {
            const newTotal = prevTotal + 1;
            if (newTotal === total) {
              clearInterval(totalInterval);
            }
            return newTotal;
          });
        }

      }, 50);

      const completedInterval = setInterval(() => {
        if(completed > 0){
          setCompleted((prevCompleted) => {
            const newCompleted = prevCompleted + 1;
            if (newCompleted === completed) {
              clearInterval(completedInterval);
            }
            return newCompleted;
          });
        }

      }, 50);

      const overdueInterval = setInterval(() => {
        if (overdue > 0) {
          setOverdue((prevOverdue) => {
            const newOverdue = prevOverdue + 1;
            if (newOverdue == 0) {
              return newOverdue;
            }
            if (newOverdue === overdue) {
              clearInterval(overdueInterval);
            }
            return newOverdue;
          });
        }
      }, 50);
      const inProcessInterval = setInterval(() => {
        if (inProcess > 0) {
          setInProcess((prevInProcess) => {
            const newInProcess = prevInProcess + 1;
            if (newInProcess === inProcess) {
              clearInterval(inProcessInterval);
            }
            return newInProcess;
          });
        }
      }, 50);

      const pendingInterval = setInterval(() => {
        if(pending > 0){
          setPending((prevPending) => {
            const newPending = prevPending + 1;
            if (newPending === pending) {
              clearInterval(pendingInterval);
            }
            return newPending;
          });
        }

      }, 50);

      return () => {
        clearInterval(totalInterval);
        clearInterval(completedInterval);
        clearInterval(overdueInterval);
        clearInterval(inProcessInterval);
        clearInterval(pendingInterval);
      };
 
  }, [props.tasks]);

  return (
    <div className="task-statistics">
      
      <div className="task-statistic-box">
        <h3>
          Total: <span className="task-statistic-numb">{total}</span>{" "}
        </h3>
        <span className="task-statistic-icon">
          <Calendar2WeekFill />
        </span>
      </div>

      <div className="task-statistic-box">
        <h3>
          Completed: <span className="task-statistic-numb">{completed}</span>{" "}
        </h3>
        <span className="task-statistic-icon">
          <CheckCircleFill />
        </span>
      </div>

      <div className="task-statistic-box">
        <h3>
          Overdue: <span className="task-statistic-numb">{overdue}</span>{" "}
        </h3>
        <span className="task-statistic-icon">
          <XCircleFill />
        </span>
      </div>

      <div className="task-statistic-box">
        <h3>
          In Process: <span className="task-statistic-numb">{inProcess}</span>{" "}
        </h3>
        <span className="task-statistic-icon">
          <AlarmFill />
        </span>
      </div>

      <div className="task-statistic-box">
        <h3>
          Pending: <span className="task-statistic-numb">{pending}</span>{" "}
        </h3>
        <span className="task-statistic-icon">
          <AlarmFill />
        </span>
      </div>
    </div>
  );
};

export default TaskStatistics;
