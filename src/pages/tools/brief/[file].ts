/** /tools/brief/blank-<類型>.docx：空白需求單（產生方式見 src/lib/brief-blank.ts） */
import type { APIRoute, GetStaticPaths } from 'astro';
import { blankBriefPaths, blankBriefResponse } from '../../../lib/brief-blank';

export const getStaticPaths: GetStaticPaths = () => blankBriefPaths();
export const GET: APIRoute = ({ params }) => blankBriefResponse('zh-Hant', params.file!);
