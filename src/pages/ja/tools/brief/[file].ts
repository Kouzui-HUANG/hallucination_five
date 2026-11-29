/** /ja/tools/brief/blank-<類型>.docx：日文的空白ヒアリングシート（產生方式見 src/lib/brief-blank.ts） */
import type { APIRoute, GetStaticPaths } from 'astro';
import { blankBriefPaths, blankBriefResponse } from '../../../../lib/brief-blank';

export const getStaticPaths: GetStaticPaths = () => blankBriefPaths();
export const GET: APIRoute = ({ params }) => blankBriefResponse('ja', params.file!);
