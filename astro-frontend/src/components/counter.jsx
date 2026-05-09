'use client';

import { useActionState } from "react";

async function submitForm(prevState, formData) {
  'use server';
  const name = formData.get("name");

  if (!name) {
    return {
      message: "Name is required",
    };
  }

  return {
    message: `Hello ${name}`,
  };
}

export default function Counter() {
  const [state, formAction] = useActionState(submitForm, {
    message: "",
  });

  return (
    <div>
      <h1>useActionState Example</h1>

      <form action={formAction}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
        />

        <button type="submit">
          Submit
        </button>
      </form>
        
      <p>{state.message}</p> 
    </div>
  );
}