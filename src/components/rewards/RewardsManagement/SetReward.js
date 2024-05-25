"use client";
import React, { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import MainModal from "../../global/modal/MainModal";
import Swal from "sweetalert2";
import BaseLoader from "../../loader/baseLoader";
import { updateReward, getRewardDetail } from "@/services/rewards";
import "../Rewards.css"

const SetReward = (props) => {
  const [form, setForm] = useState({
    img: "",
    title: "",
    description: "",
    quantity: 0,
    price: 0,
    slug: ""
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [rewardImg, setRewardImg] = useState();

  const handleRewardImageUpload = (e) => {
    const file = e.target.files[0];
    transformFile(file);
  };


  const transformFile = (file) => {
    const reader = new FileReader();
    if (file) {
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setRewardImg(reader.result);
        setField("img", reader.result);
      };
    } else {
      setRewardImg("");
    }
  };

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

  const validateForm = () => {
    const { img, title, description, quantity, price, slug } = form;
    const newErrors = {};

    if (!img) newErrors.img = "Please upload an image.";
    if (!title || title === "") newErrors.title = "Please enter a title.";
    if (!description || description === "")
      newErrors.description = "Please enter a description.";
    if (!quantity || quantity <= 0) newErrors.quantity = "Please enter a quantity.";
    if (!price || price <= 0) newErrors.price = "Please enter a price.";
    if (!slug || slug === "") newErrors.slug = "Please enter a slug.";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsLoading(true);
    try {
      const data = await updateReward(form._id, form);
      setIsLoading(false);

      if (data.isSuccess) {
        Swal.fire({
          icon: "success",
          text: data.message,
        }).then((result) => {
          if (result.isConfirmed) {
            props.getRewards();
            props.onHide();
          }
        });
      } else {
        Swal.fire({
          icon: "error",
          text: data.message,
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

  const getReward = async (id) => {
    setIsLoading(true);
    const data = await getRewardDetail(id);
    if (data.isSuccess) {
        console.log(data)
      setForm(data.rewards);
      setRewardImg(data.rewards.img);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (props.show && props.rewardId) {
      getReward(props.rewardId);
    }
  }, [props.show, props.rewardId]);

  return (
    <MainModal {...props} modalTitle="Update Reward">
      {isLoading ? <BaseLoader /> : ""}


    <Col md={2} className="mb-3">
    {rewardImg && (
          <img src={rewardImg} className="reward-detail-img" alt="Reward" />
        )}
    </Col>

      <Col md={6} className="mb-3">
        <Form.Label>Reward Card Image</Form.Label>
        <Form.Control
          onChange={handleRewardImageUpload}
          type="file"
          accept="image/*"
          isInvalid={!!errors.img}
        />

        <Form.Control.Feedback type="invalid">
          {errors.img}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Title</Form.Label>
        <Form.Control
          type="text"
          value={form.title}
          onChange={(e) => setField("title", e.target.value)}
          isInvalid={!!errors.title}
        />
        <Form.Control.Feedback type="invalid">
          {errors.title}
        </Form.Control.Feedback>
      </Col>

      <Col md={12} className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          style={{ height: "120px" }}
          value={form.description}
          onChange={(e) => setField("description", e.target.value)}
          isInvalid={!!errors.description}
        />
        <Form.Control.Feedback type="invalid">
          {errors.description}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Quantity</Form.Label>
        <Form.Control
          type="number"
          value={form.quantity}
          onChange={(e) => setField("quantity", e.target.value)}
          isInvalid={!!errors.quantity}
        />
        <Form.Control.Feedback type="invalid">
          {errors.quantity}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Price</Form.Label>
        <Form.Control
          type="number"
          value={form.price}
          onChange={(e) => setField("price", e.target.value)}
          isInvalid={!!errors.price}
        />
        <Form.Control.Feedback type="invalid">
          {errors.price}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Slug</Form.Label>
        <Form.Control
          type="text"
          value={form.slug}
          onChange={(e) => setField("slug", e.target.value)}
          isInvalid={!!errors.slug}
        />
        <Form.Control.Feedback type="invalid">
          {errors.slug}
        </Form.Control.Feedback>
      </Col>

      <Col md={12}>
        <button
          className="create-btn"
          type="button"
          onClick={(e) => handleSubmit(e)}
        >
          Update Reward
        </button>
      </Col>
    </MainModal>
  );
};

export default SetReward;
