import MDXComponents from '@theme-original/MDXComponents';

function Table(props) {
  return (
    <div className="table-scroll">
      <table {...props} />
    </div>
  );
}

export default {
  ...MDXComponents,
  table: Table,
};
