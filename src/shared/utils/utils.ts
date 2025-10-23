/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const pastelColors = [
  { backgroundColor: "hsl(170, 70%, 96%)", color: "hsl(170, 60%, 40%)" }, // Mint Green
  { backgroundColor: "hsl(220, 100%, 97%)", color: "hsl(220, 80%, 65%)" }, // Blue
  { backgroundColor: "hsl(340, 100%, 98%)", color: "hsl(340, 90%, 70%)" }, // Pink
  { backgroundColor: "hsl(45, 100%, 96%)", color: "hsl(45, 90%, 60%)" }, // Yellow
  { backgroundColor: "hsl(25, 100%, 97%)", color: "hsl(25, 90%, 65%)" }, // Peach
  { backgroundColor: "hsl(260, 100%, 98%)", color: "hsl(260, 80%, 75%)" }, // Lavender
];

export const generateColorFromString = (str: string) => {
  if (!str)
    return {
      backgroundColor: "hsl(240, 4.8%, 95.9%)",
      color: "hsl(240, 5.9%, 10%)",
    };
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % pastelColors.length;
  const { backgroundColor, color } = pastelColors[index];
  return { backgroundColor, color };
};

export const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (_error) => reject(new Error('File reading failed'));
  });

// Alias for compatibility
export const fileToDataUri = fileToBase64;
