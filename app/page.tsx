import fs from 'fs';
import path from 'path';
import TrainerApp from './components/TrainerApp';

export default function Home() {
  const htmlPath = path.join(process.cwd(), 'index.html');
  const htmlContent = fs.readFileSync(htmlPath, 'utf-8');

  const styleMatch = htmlContent.match(/<style>([\s\S]*?)<\/style>/);
  const bodyMatch = htmlContent.match(/<body>([\s\S]*?)<script>/);
  const scriptMatch = htmlContent.match(/<script>([\s\S]*?)<\/script>/);

  return (
    <TrainerApp
      css={styleMatch?.[1] ?? ''}
      html={bodyMatch?.[1] ?? ''}
      js={scriptMatch?.[1] ?? ''}
    />
  );
}
