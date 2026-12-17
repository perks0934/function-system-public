/* the address of the database and its publishable key (Supabase, Project Settings, API keys).
   the key is meant to be public; what each person can read or change is decided by the database rules,
   which only let in addresses on the members list. the other values are optional. */
window.FS_CONFIG = {
  url: '',            // https://<project-ref>.supabase.co
  key: '',            // sb_publishable_...
  org: '',            // the name of the group, next to function-system on the sign-in page
  contact: '',        // an address people can write to for access, on the sign-in page
  tracks: ['main']    // the funding tracks a grant or a branch can belong to
};
