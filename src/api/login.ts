const BASE_URL = import.meta.env.VITE_API_BASE_URL;
console.log(BASE_URL);

interface LoginResponse {
  HasError: boolean;
  Data: {
    User: string;
    Token: string;
  };
}
export async function login(username: string, password: string): Promise<string> {
  const formData = new FormData();
  formData.append('userName', username);
  formData.append('password', password);

  const response = await fetch(`${BASE_URL}/api/Auth/GetAccess`, {
    method: 'POST',
    body: formData,
  });
 
  
  if (!response.ok) {
    throw new Error('Login failed (bad response)');
  }

  const result: LoginResponse = await response.json();

  if (result.HasError || !result.Data?.Token) {
    throw new Error('Login failed (API error)');
  }

  return result.Data.Token;
}
