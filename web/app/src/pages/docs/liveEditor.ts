import type { Editor } from "@tiptap/core";

/** liveEditor hides an editor that has been destroyed. When useEditor's deps
 *  change, TipTap 3 destroys the old instance (clearing its storage, schema
 *  and commands, which v2 kept) a render before the new one arrives; the
 *  toolbars and effects must see "no editor" rather than that husk. */
export function liveEditor<E extends Editor>(editor: E | null): E | null {
  return editor && (editor as unknown as { schema: unknown }).schema ? editor : null;
}
