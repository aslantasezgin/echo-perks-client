import React, { useState, useEffect } from "react";
import {
  AlarmFill,
  Calendar2WeekFill,
  CheckCircleFill,
  XCircleFill,
} from "react-bootstrap-icons";
import "./Tasks.css";

const TaskStatistics = () => {
  const [total, setTotal] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [overdue, setOverdue] = useState(0);
  const [inProcess, setInProcess] = useState(0);
  const [pending, setPending] = useState(0);

  useEffect(() => {
    const totalInterval = setInterval(() => {
      setTotal((prevTotal) => {
        const newTotal = prevTotal + 1;
        if (newTotal === 40) {
          clearInterval(totalInterval);
        }
        return newTotal;
      });
    }, 50);

    const completedInterval = setInterval(() => {
      setCompleted((prevCompleted) => {
        const newCompleted = prevCompleted + 1;
        if (newCompleted === 30) {
          clearInterval(completedInterval);
        }
        return newCompleted;
      });
    }, 50);

    const overdueInterval = setInterval(() => {
      setOverdue((prevOverdue) => {
        const newOverdue = prevOverdue + 1;
        if (newOverdue === 5) {
          clearInterval(overdueInterval);
        }
        return newOverdue;
      });
    }, 50);
    const inProcessInterval = setInterval(() => {
      setInProcess((prevInProcess) => {
        const newInProcess = prevInProcess + 1;
        if (newInProcess === 5) {
          clearInterval(inProcessInterval);
        }
        return newInProcess;
      });
    }, 50);

    const pendingInterval = setInterval(() => {
      setPending((prevPending) => {
        const newPending = prevPending + 1;
        if (newPending === 5) {
          clearInterval(pendingInterval);
        }
        return newPending;
      });
    }, 50);

    return () => {
      clearInterval(totalInterval);
      clearInterval(completedInterval);
      clearInterval(overdueInterval);
      clearInterval(inProcessInterval);
      clearInterval(pendingInterval);

    };
  }, []);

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
