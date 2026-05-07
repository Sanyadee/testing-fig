import { useState } from "react";
const dropdownData = [
  {
    options: ["Groceries"],
  },
  {
    options: ["Premium Fruits"],
  },
  {
    options: ["Home & Kitchen"],
  },
  {
    options: ["Fashion"],
  },
  {
    options: ["Electronics"],
  },
  {
    options: ["Beauty"],
  },
  {
    options: ["Home Improvement"],
  },
  {
    options: ["Sports, Toy & Luggage"],
  },
];
const Third = () => {
  const [values, setValues] = useState({});

  const handleChange = (label, value) => {
    setValues((prev) => ({
      ...prev,
      [label]: value,
    }));
  };
  return (
    <div>
      <hr />
      <div className="dropdown-div">
        {dropdownData.map((item, index) => (
          <div key={index}>
            <label>{item.label}</label>

            <select
              className="select"
              value={values[item.label] || ""}
              onChange={(e) => handleChange(item.label, e.target.value)}
            >
              {/* <option value="">-- Select --</option> */}

              {item.options.map((opt, i) => (
                <option key={i} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <hr />
    </div>
  );
};

export default Third;
