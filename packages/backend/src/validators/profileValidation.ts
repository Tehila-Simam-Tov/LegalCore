
// // export function validateProfile(body: any): { valid: boolean; errors: { field: string; message: string }[] } {
// //   const errors: { field: string; message: string }[] = [];

// //   if (!body.full_name || typeof body.full_name !== "string") {
// //     errors.push({ field: "full_name", message: "Missing or invalid full name" });
// //   }

// //   if (typeof body.project_link !== "string") {
// //     errors.push({ field: "project_link", message: "invalid project link" });
// //   }

// //   if (!body.role_description || typeof body.role_description !== "string") {
// //     errors.push({ field: "role_description", message: "Missing or invalid role description" });
// //   }

// //   if (!body.country_region || typeof body.country_region !== "string") {
// //     errors.push({ field: "country_region", message: "Missing or invalid country region" });
// //   }

// //   if (!Array.isArray(body.keywords)) {
// //     errors.push({ field: "keywords", message: "Keywords must be an array" });
// //   }

// //   if (!body.connection_types || !Array.isArray(body.connection_types)) {
// //     errors.push({ field: "connection_types", message: "Missing or invalid connection types" });
// //   }

// //   if (!body.engagement_types || !Array.isArray(body.engagement_types)) {
// //     errors.push({ field: "engagement_types", message: "Missing or invalid engagement types" });
// //   }

// //   if (typeof body.is_visible !== "boolean") {
// //     errors.push({ field: "is_visible", message: "Visibility must be a boolean" });
// //   }

// //   if (!body.user_id || typeof body.user_id !== "string") {
// //     errors.push({ field: "user_id", message: "Missing user ID" });
// //   }

// //   return {
// //     valid: errors.length === 0,
// //     errors,
// //   };
// // }
// export function validateProfile(body: any): {
//   valid: boolean;
//   errors: { field: string; message: string }[];
// } {
//   const errors: { field: string; message: string }[] = [];

// function isValidHttpUrl(urlString: string): boolean {
//   try {
//     const url = new URL(urlString);
//     return url.protocol === "http:" || url.protocol === "https:";
//   } catch (err) {
//     return false;
//   }
// }
// if (body.project_link !== undefined && body.project_link !== null && body.project_link !== "") {
//   if (!isValidHttpUrl(body.project_link)) {
//     errors.push({ field: "project_link", message: "Invalid project link URL" });
//   }
// }


//   if (!body.full_name || typeof body.full_name !== "string") {
//     errors.push({ field: "full_name", message: "Missing or invalid full name" });
//   }

//   if (
//     typeof body.project_link !== "string" ||
//     !isValidHttpUrl(body.project_link)
//   ) {
//     errors.push({ field: "project_link", message: "Invalid project link" });
//   }

//   if (!body.role_description || typeof body.role_description !== "string") {
//     errors.push({ field: "role_description", message: "Missing or invalid role description" });
//   }

//   if (!body.country_region || typeof body.country_region !== "string") {
//     errors.push({ field: "country_region", message: "Missing or invalid country region" });
//   }

// if (
//   !Array.isArray(body.keywords) ||
//   body.keywords.length < 1 ||
//   body.keywords.length > 3
// ) {
//   errors.push({
//     field: "keywords",
//     message: "Keywords must be an array with 1 to 3 items",
//   });
// }

//   if (!body.connection_types || !Array.isArray(body.connection_types)) {
//     errors.push({ field: "connection_types", message: "Missing or invalid connection types" });
//   }

//   if (!body.engagement_types || !Array.isArray(body.engagement_types)) {
//     errors.push({ field: "engagement_types", message: "Missing or invalid engagement types" });
//   }

//   if (!body.user_id || typeof body.user_id !== "string") {
//     errors.push({ field: "user_id", message: "Missing user ID" });
//   }

//   return {
//     valid: errors.length === 0,
//     errors,
//   };
// }
export function validateProfile(body: any): {
  valid: boolean;
  errors: { field: string; message: string }[];
} {
  const errors: { field: string; message: string }[] = [];
console.log(body.params);
  function isValidHttpUrl(urlString: string): boolean {
    try {
      const url = new URL(urlString);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch (err) {
      return false;
    }
  }

  // project_link הוא שדה אופציונלי, אז בודקים רק אם קיים ומלא
  if (body.project_link !== undefined && body.project_link !== null && body.project_link !== "") {
    if (typeof body.project_link !== "string" || !isValidHttpUrl(body.project_link)) {
      errors.push({ field: "project_link", message: "Invalid project link URL" });
    }
  }

  if (!body.full_name || typeof body.full_name !== "string") {
    errors.push({ field: "full_name", message: "Missing or invalid full name" });
  }

  if (!body.role_description || typeof body.role_description !== "string") {
    errors.push({ field: "role_description", message: "Missing or invalid role description" });
  }

  if (!body.country_region || typeof body.country_region !== "string") {
    errors.push({ field: "country_region", message: "Missing or invalid country region" });
  }

  if (!Array.isArray(body.keywords) || body.keywords.length < 1 || body.keywords.length > 3) {
    errors.push({
      field: "keywords",
      message: "Keywords must be an array with 1 to 3 items",
    });
  }

  if (!body.connection_types || !Array.isArray(body.connection_types)) {
    errors.push({ field: "connection_types", message: "Missing or invalid connection types" });
  }

  if (!body.engagement_types || !Array.isArray(body.engagement_types)) {
    errors.push({ field: "engagement_types", message: "Missing or invalid engagement types" });
  }

  if (typeof body.is_visible !== "boolean") {
    errors.push({ field: "is_visible", message: "Visibility must be a boolean" });
  }

  if (!body.user_id || typeof body.user_id !== "string") {
    errors.push({ field: "user_id", message: "Missing user ID" });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
