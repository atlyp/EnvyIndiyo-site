import { LiPair } from "../Components/LiPair";

export const SignUp = () => {
  return (
    <div>
      <h1>Sign up to receive updates</h1>
      <form class="max-w-sm mx-auto">
        <LiPair
          labelFor={"email"}
          labelText={"Email Address"}
          inputType={"email"}
          inputPlaceholder={"Email Address *"}
        />
        <LiPair
          labelFor={"number"}
          labelText={"Phone Number"}
          inputType={"tel"}
          inputPlaceholder={"Phone Number *"}
        />
        <select className="w-full rounded-md">
          <option value="US">United States</option>
          <option value="CA">Canada</option>
        </select>
      </form>
    </div>
  );
};
