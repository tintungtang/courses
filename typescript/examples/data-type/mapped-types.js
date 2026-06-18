const courseDraft = {
    title: "TypeScript Basics",
    durationInHours: 4,
};
console.log(courseDraft);
// Every property is optional because of the "?" modifier.
const emptyDraft = {};
console.log(emptyDraft);
// Every property is readonly because of the "readonly" modifier.
// courseDraft.title = "Advanced TypeScript"; // Error: cannot assign to readonly property
function publishCourse(course) {
    return {
        ...course,
        isPublished: true,
    };
}
const publishedCourse = publishCourse({
    id: 1,
    title: "Mapped Types",
    durationInHours: 2,
    isPublished: false,
});
console.log(publishedCourse);
export {};
//# sourceMappingURL=mapped-types.js.map