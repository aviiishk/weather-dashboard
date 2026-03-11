import Card from "./Card";
import { useSuspenseQuery } from "@tanstack/react-query";
import { getWeather } from "../../api";
import cloud from "../../assets/cloud.svg";
import wind from "../../assets/wind.svg";
import sunrise from "../../assets/sunrise.svg";
import sunset from "../../assets/sunset.svg";
import uv from "../../assets/uv.svg";
import type { Coords } from "../../types";


type Props = {
  coords: Coords
};
export default function AdditionalInfo({coords}: Props) {
  const { data } = useSuspenseQuery({
    queryKey: ["weather",coords],
    queryFn: () => getWeather({ lat: coords.lat, lon: coords.lon }),
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
    retry: 1,
  });
  return (
    <Card
      title="Additional Weather Info"
      childrenClassName="flex flex-col gap-8"
    >
      {extraData.map(({ label, value,image }) => (
        <div key={value} className="flex justify-between ">
          <div className="flex justify-between gap-2 items-center">
            <span>{label}</span>
            <img className="size-5 invert " src={image} alt="" />
          </div>
          <span>
            <FormatValue value={value} number={data.current[value]} />
          </span>
        </div>
      ))}
    </Card>
  );
}

function FormatValue({ value, number }: { value: string; number: number }) {
  if (value === "sunrise" || value === "sunset") {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(number * 1000));
  }
  return number;
}

const extraData = [
  {
    label: "Cloudiness",
    value: "clouds",
    image: cloud,
  },
  {
    label: "Wind direction",
    value: "wind_deg",
    image: wind,
  },
  {
    label: "Sunrise",
    value: "sunrise",
    image: sunrise,
  },
  {
    label: "Sunset",
    value: "sunset",
    image: sunset,
  },
  {
    label: "UV Index",
    value: "uvi",
    image: uv,
  },
];

