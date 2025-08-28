import React from 'react';

function Contact({ avatar, name, email, phone }) {
  return (
    <div className="bg-light-blue rounded d-flex justify-content-between p-3 w-340px">
      <div className="d-flex gap-10px">
        <img width="24" height="24" src={avatar} alt="" />
        <div className="d-flex flex-column">
          <p className="text-primary mb-2">{name}</p>
          <p className="text-secondary fs-12px mb-0">{email}</p>
        </div>
      </div>
      <div className="d-flex align-items-center align-self-end gap-1">
        <img src="/svg/icons/phone.svg" alt="" />
        <p className="text-secondary fs-12px mb-0">{phone}</p>
      </div>
    </div>
  );
}

export default Contact;
