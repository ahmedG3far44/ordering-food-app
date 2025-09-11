import { useEffect, useState } from "react";

function useQuery<T>(func: () => Promise<T>) {
  const [pending, setPending] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    let isMounted = true;

    const handleReqFunc = async () => {
      try {
        setPending(true);
        setError(null);
        const result: T = await func();
        if (isMounted) {
          setData(result);
        }
      } catch (err) {
        if (isMounted) {
          setError((err as Error).message);
        }
      } finally {
        if (isMounted) {
          setPending(false);
        }
      }
    };

    handleReqFunc();

    return () => {
      isMounted = false;
    };
  }, [func]);

  return { pending, error, data };
}

export default useQuery;
