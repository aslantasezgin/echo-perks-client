import React, { useEffect, useState, useRef  } from "react";
import { Form } from "react-bootstrap";
import TaskMessage from "./TaskMessage";
import Col from "react-bootstrap/Col";
import { createMessage, getTaskMessages } from "@/services/messages";
import { getTokenFromCookie } from "@/helpers/getCookie";
import { jwtDecode } from "jwt-decode";
import Swal from "sweetalert2";
import BaseLoader from "@/components/loader/baseLoader";
import Skeleton from "react-loading-skeleton";

const TaskMessages = (props) => {


  const [form, setForm] = useState({
  "taskId":props.taskId,
  });
  const [messages, setMessages] = useState([]);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [taskId, setTaskId] = useState()
  const token = getTokenFromCookie();
  const user = jwtDecode(token);
  const messagesEndRef = useRef(null);


  const setField = (field, value) => {
    setForm({
      ...form,
      [field]: value,
    });

    if (!!errors[field])
      setErrors({
        ...errors,
        [field]: null,
      });
  };

  //validateForm
  const validateForm = () => {
    const { message } = form;
    const newErrors = {};
    if (!message || !message === "")
      newErrors.message = "Please enter the message.";

    return newErrors;
  };

  //submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsLoading(true);
    try {
      const data = await createMessage(form);
      setIsLoading(false);

      if (data.isSuccess) {
        Swal.fire({
          icon: "success",
          text: data.message,
        }).then((result) => {
          if (result.isConfirmed) {
            setField("message", "");
            getMessages(props.taskDetail._id);

          }
        });
      } else {
        Swal.fire({
          icon: "error",
          text: data.error._message,
        });
      }
    } catch (error) {
      console.error("Error:", error);
      Swal.fire({
        icon: "error",
        text: "An error occurred. Please try again later.",
      });
    }
  };

 

    //getMessages
    const getMessages = async (id) => {
      const data = await getTaskMessages(id);
      if (data.isSuccess == true) {
        setMessages(data.messages);

      }
    };

    
  
    const scrollToBottom = () => {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth", block: "end", inline: "nearest" });
    };

    useEffect(() => {
      getMessages(props.taskId);
  
      if (user.userType == 2) {
        setField("receiverId", props.taskDetail.userId);
      } else {
        setField("receiverId", props.taskDetail.leadId);
      }
    }, [props.taskDetail]);

    useEffect(() => {
      setTimeout(() => {
        scrollToBottom();
      }, 100);
    }, [messages]);
  

  return (
    <>
      <div className="task-messages">
        {isLoading ? <BaseLoader /> : ""}

      
      {messages == undefined ? <Skeleton/> : <TaskMessage messages={messages} taskDetail={props.taskDetail} /> }
        
        <div style={{paddingBottom:"20px"}} ref={messagesEndRef}></div>

      </div>

      <div className="message-area">
        <Col md={12}>
          <Form.Label>Your Message</Form.Label>
          <Form.Control
            onChange={(e) => {
              setField("message", e.target.value);
            }}
            value={form.message}
            isInvalid={!!errors.message}
            className={!!errors.message && "red-border"}
            as="textarea"
            style={{ height: "80px" }}
          />
          <Form.Control.Feedback type="invalid">
            {errors.message}
          </Form.Control.Feedback>

         
          <button
            onClick={(e) => {
              handleSubmit(e);
            }}
            className="btn-send-message"
          >
            Send Message
          </button>
        </Col>
      </div>
    </>
  );
};

export default TaskMessages;
