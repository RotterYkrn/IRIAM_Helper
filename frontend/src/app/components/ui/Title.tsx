import type { ProjectTitle } from "@/domain/projects/tables/Project";

type Props = {
    title: ProjectTitle;
};

const Title = ({ title }: Props) => {
    return <h1 className="text-3xl font-bold">{title}</h1>;
};

export default Title;
