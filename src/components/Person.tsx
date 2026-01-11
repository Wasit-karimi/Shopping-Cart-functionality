/* eslint-disable react-refresh/only-export-components */
type Props = {
  name: string;
  age: number;
  isMarried: boolean;
  country: Countries;
}

export enum Countries {
  Brazil = "Brazil",
  India = "India",
  Afg = "Afghanistan",
  Spain = "Spain",
}

export const User = ({ name, age, isMarried, country }: Props) => {
  return (
    <div className="shadow-md py-2">
      <div className="w-[30%] mt-2 mx-auto">
        <p>Name : {name}</p>
        <p>Age : {age}</p>
        <p>
          {name} is {isMarried ? "married" : "single"}
        </p>
        <p>He is from {country}</p>
      </div>
    </div>
  );
};
