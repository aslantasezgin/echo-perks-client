import React from "react";
import "./RewardsDetail.css"
import { BasketFill } from "react-bootstrap-icons";
const RewardsDetail = () => {
  return (
    <div className="rewards-detail">
      <div className="rewards-img">
        <img src="https://bel-lighting.com/wp-content/uploads/2022/03/SUMMER-HOLIDAYS-2021-1.jpg"></img>
        <div className="rewards-dates">
        <span className="rewards-date">Start Date: <b>26.10.21</b></span>
        <span className="rewards-date">Last Date: <b>26.10.21</b></span>
        </div>

        <div className="rewards-buy">
        <span className="rewards-point"><b>4000</b> Point</span>
        <button className="create-btn"><span><BasketFill/></span>BUY</button>
        </div>

      </div>
      <div className="rewards-description">
        <h2>SUMMER HOLIDAY AWARD</h2>
        <p>
          Summer, with its warm embrace and sun-kissed days, is a season that
          holds a special place in our hearts. It is a time of relaxation,
          adventure, and creating lasting memories. In recognition of the joy
          and rejuvenation that summer brings, we are thrilled to announce the
          "Summer Holiday Award."
        </p>
        <p>
          This award is a celebration of those individuals who have truly
          embraced the spirit of summer and made the most of their holiday
          season. Whether it's embarking on a thrilling journey, enjoying the
          tranquility of nature, or simply relishing moments of leisure with
          loved ones, the Summer Holiday Award aims to honor those who have made
          their summer truly exceptional.
        </p>
        <p>
          Criteria for the Summer Holiday Award include creativity in planning
          holiday activities, a positive impact on the community, and the
          ability to capture the essence of summer in a unique and inspiring
          way. We encourage nominees to share their stories, photos, or even
          artwork that reflects the beauty and vibrancy of their summer
          experiences.
        </p>
        <p>
          The winner of the Summer Holiday Award will not only receive
          recognition for their outstanding summer adventures but will also be
          rewarded with a special prize that aims to add an extra touch of
          warmth and joy to their future endeavors.
        </p>
        <p>
          We invite you to nominate yourself or someone you know who has made
          this summer truly unforgettable. Let's celebrate the magic of summer
          and the individuals who embody the spirit of the season.
        </p>
        <p>
          May your summer be filled with sunshine, laughter, and the delightful
          memories that last a lifetime!
        </p>
      </div>
    </div>
  );
};

export default RewardsDetail;
