const LOG_API = "http://4.224.186.213/evaluation-service/logs";

export async function Log(
  stack: string,
  level: string,
  packageName: string,
  message: string
) {
  const token = "SfFuWg";

  const body = {
    stack,
    level,
    package: packageName,
    message,
  };

  try {
    const response = await fetch(LOG_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.error(error);
  }
}