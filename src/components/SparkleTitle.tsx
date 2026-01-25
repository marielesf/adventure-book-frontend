import { SparkleWrapper } from './SparkleWrapper';

export const SparklTitle = () => {
  return (
    <div className="relative flex items-center justify-center w-16 h-16">
      <SparkleWrapper size={4} className="absolute top-3.5 left-1" />
      <SparkleWrapper size={7} />
      <SparkleWrapper size={3} className="absolute top-11 -left-7" />
    </div>
  );
};
