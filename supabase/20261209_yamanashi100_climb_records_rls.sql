-- プロジェクト: yamanashi-100 (fmrpfnhswrixbdwdoqpp)
-- 作成日: 2026-12-09
-- 内容: climb_records テーブルのRLS有効化およびアクセスポリシー設定

-- 1. RLSを有効化
ALTER TABLE public.climb_records ENABLE ROW LEVEL SECURITY;

-- 2. 既存ポリシーがあれば削除（再実行時のエラー防止用）
DROP POLICY IF EXISTS "Allow app access to climb records" ON public.climb_records;

-- 3. アプリからのアクセス（anon / authenticated）を許可するポリシーを作成
CREATE POLICY "Allow app access to climb records"
ON public.climb_records
FOR ALL
TO anon, authenticated
USING (true)
WITH CHECK (true);
